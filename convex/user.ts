import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { Id } from "./_generated/dataModel";

async function getRelatedUsers(ctx: any, userId: Id<"UserTable">) {
    const currentUser = await ctx.db.get(userId);

    if (!currentUser) {
        return null;
    }

    const relatedUsers = await ctx.db
        .query("UserTable")
        .filter((q: any) => q.eq(q.field("email"), currentUser.email))
        .collect();

    const allowedUserIds = new Set(relatedUsers.map((user: any) => String(user._id)));

    return {
        currentUser,
        relatedUsers,
        allowedUserIds,
    };
}

export const CreateNewUser=mutation({
    args:{
        name:v.string(),
        email:v.string()
    },
    handler:async (ctx,args)=>{
        const user =await ctx.db.query('UserTable').filter((q)=>q.eq(q.field('email'),args.email)).collect();
        if(user?.length===0){
            const userData={
                name:args.name,
                email:args?.email,
                token:5000
            }
            const result = await ctx.db.insert('UserTable',userData);
            // Return the inserted document with its ID
            return {
                _id: result as Id<"UserTable">,
                ...userData
            };
        }
        return user[0];

    }
})

export const GetUserByEmail = query({
    args: {
        email: v.string(),
    },
    handler: async (ctx, args) => {
        const user = await ctx.db.query('UserTable')
            .filter(q => q.eq(q.field('email'), args.email))
            .first();
        return user;
    },
})

export const UpgradeCredits = mutation({
    args: {
        userId: v.id("UserTable"),
        credits: v.number(),
        planName: v.string(),
        paymentId: v.optional(v.string()),
    },
    handler: async (ctx, args) => {
        const user = await ctx.db.get(args.userId);
        if (!user) {
            throw new Error("User not found");
        }

        const nextCredits = (user.token ?? 0) + args.credits;
        await ctx.db.patch(args.userId, {
            token: nextCredits,
            subscription: `${args.planName}|${Date.now()}|${args.paymentId ?? "manual"}`,
        });

        await ctx.db.insert("NotificationsTable", {
            userId: args.userId,
            title: "Subscription activated",
            message: `${args.planName} credits added successfully.`,
            type: "success",
            isRead: false,
            createdAt: Date.now(),
        });

        return {
            token: nextCredits,
        };
    },
})

export const GetDashboardSnapshot = query({
    args: {
        userId: v.id("UserTable"),
    },
    handler: async (ctx, args) => {
        const related = await getRelatedUsers(ctx, args.userId);

        if (!related) {
            return null;
        }

        const { currentUser, relatedUsers, allowedUserIds } = related;

        const agents = (await ctx.db.query("AgentTable").order("desc").collect())
            .filter((agent: any) => allowedUserIds.has(String(agent.userId)))
            .sort(
                (a: any, b: any) =>
                    (b.updatedAt ?? b.createdAt ?? b._creationTime) -
                    (a.updatedAt ?? a.createdAt ?? a._creationTime)
            );

        const agentChatHistory = (await ctx.db.query("AgentChatHistoryTable").order("desc").collect())
            .filter((chat: any) => allowedUserIds.has(String(chat.userId)));

        const chatHistory = (await ctx.db.query("ChatHistoryTable").order("desc").collect())
            .filter((chat: any) => allowedUserIds.has(String(chat.userId)));

        const mediaRows = (await ctx.db.query("MediaGenerationTable").order("desc").collect())
            .filter((media: any) => allowedUserIds.has(String(media.userId)));

        const notifications = (await ctx.db.query("NotificationsTable").order("desc").collect())
            .filter((notification: any) => allowedUserIds.has(String(notification.userId)));

        const unreadNotifications = notifications.filter((notification: any) => !notification.isRead).length;
        const generatedImages = mediaRows.filter(
            (media: any) => media.mediaType === "image" && media.status === "generated"
        ).length;
        const generatedVideos = mediaRows.filter(
            (media: any) => media.mediaType === "video" && media.status === "generated"
        ).length;
        const pendingMedia = mediaRows.filter((media: any) => media.status === "pending").length;
        const failedMedia = mediaRows.filter((media: any) => media.status === "failed").length;
        const totalMessages = agentChatHistory.length + chatHistory.length;
        const activeChatAgents = new Set(agentChatHistory.map((chat: any) => chat.agentId)).size;
        const publishedAgents = agents.filter((agent: any) => agent.published).length;
        const draftAgents = agents.length - publishedAgents;

        return {
            profile: {
                _id: currentUser._id,
                name: currentUser.name,
                email: currentUser.email,
                token: currentUser.token ?? 0,
                subscription: currentUser.subscription ?? null,
                memberSince: currentUser._creationTime,
                relatedUserRecords: relatedUsers.length,
            },
            summary: {
                totalAgents: agents.length,
                publishedAgents,
                draftAgents,
                totalMessages,
                activeChatAgents,
                totalNotifications: notifications.length,
                unreadNotifications,
                totalMediaJobs: mediaRows.length,
                generatedImages,
                generatedVideos,
                pendingMedia,
                failedMedia,
            },
            tables: {
                UserTable: relatedUsers.length,
                AgentTable: agents.length,
                AgentChatHistoryTable: agentChatHistory.length,
                ChatHistoryTable: chatHistory.length,
                MediaGenerationTable: mediaRows.length,
                NotificationsTable: notifications.length,
            },
            recentAgents: agents.slice(0, 8).map((agent: any) => ({
                ...agent,
                toolCount: agent.customTools?.length ?? 0,
            })),
            recentNotifications: notifications.slice(0, 6),
            recentMedia: mediaRows.slice(0, 6),
        };
    },
});

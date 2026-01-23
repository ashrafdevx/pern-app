import { prisma } from "@/lib/prisma";
import { auth, currentUser } from "@clerk/nextjs/server";

export const syncUser = async () => {
  const user = await currentUser();
  const { userId } = await auth();
  // console.log("user", user);

  if (!userId && !user) {
    return "No user";
  }
  const existingUser = await prisma.user.findUnique({
    where: {
      id: userId,
    },
  });
  if (existingUser) {
    return existingUser;
  }

  if (user) {
    const newUser = await prisma.user.create({
      data: {
        id: userId,
        email:
          user.emailAddresses?.[0]?.emailAddress ||
          user.primaryEmailAddress?.emailAddress ||
          user.email,
        username:
          user.username ??
          user.firstName ??
          user.emailAddresses?.[0]?.emailAddress?.split("@")[0],
        name:
          `${user.firstName} ${user?.lastName}` ??
          user.emailAddresses?.[0]?.emailAddress?.split("@")[0],
        clerkId: userId,
        image: user.imageUrl,
      },
    });
    return newUser;
  }
  return "No user";
};

// Get User Details
export const getUserDetails = async (userId) => {
  if (!userId) {
    const user = await currentUser();
    userId = user.id;
  }
  return prisma.user.findUnique({
    where: {
      id: userId,
    },
    include: {
      _count: {
        select: {
          followers: true,
          following: true,
          posts: true,
        },
      },
    },
  });
};

// Get User Details In DB
export const getDbUserId = async () => {
  const { userId } = await auth();

  if (!userId) throw new Error("Unauthenticated");

  const user = await getUserDetails(userId);
  if (!user) throw new Error("No user");

  return user?.id;
};

// Get Random User
export const getRandomUser = async () => {
  try {
    const userId = await getDbUserId();

    const randomUsers = await prisma.user.findMany({
      where: {
        AND: [
          { NOT: { id: userId } },
          {
            NOT: {
              followers: {
                some: {
                  followerId: userId,
                },
              },
            },
          },
        ],
      },
      select: {
        id: true,
        username: true,
        name: true,
        image: true,
        followers: true,
        following: true,
        _count: {
          select: {
            followers: true,
            following: true,
          },
        },
      },
      take: 3,
    });
    return randomUsers;
  } catch (error) {
    console.log(error);
    return [];
  }
};

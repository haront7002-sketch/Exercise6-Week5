function getUser(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
        if (userId > 0) {
            resolve({
            id: userId,
            name: `Taaraa Haron ${userId}`,
            email: `yormom${userId}@mail.com`,
            registered: new Date().toLocaleDateString(),
        });
        } else {
        reject(`Invalid userID: ${userId}`);
        }
    }, 1500);
    });
}

function createUserCard(user) {  
    return `
        <section class="user">
        <h2>${user.name}</h2>
        <p>Email: ${user.email}</p>
        <small>Joined: ${user.registered}</small>
        </section>
    `;
}

function getUserPosts(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
        if (userId > 0) {
            const posts = [
            { id: 1, title: "Learning python", content: "", userId },
            { id: 2, title: "learning java script", content: "Async and promises", userId },
            ];
            resolve(posts);
        } else {
            reject(`No posts found for user ID: ${userId}`);
        }
        }, 1000);
    });
}

function getUserDataWithPosts(userId) {
    return getUser(userId)
        .then(user => {
        return getUserPosts(user.id).then(posts => ({ user, posts }));
        })
        .catch(err => {
        console.error("Something went wrong:", err);
        throw err;
        });
}

async function getUserDataWithPostsAsync(userId) {
    try {
        console.log(`Fetching data for user ${userId}...`);
        const user = await getUser(userId);
        console.log("User data received:", user);

        const posts = await getUserPosts(user.id);
        console.log(`Fetched ${posts.length} posts.`);

        return { user, posts };
    } catch (error) {
        console.error("Failed to fetch user data:", error);
        return null;
    }
}

async function getMultipleUsers(userIds) {
    const results = await Promise.allSettled(userIds.map(id => getUser(id)));

    const validUsers = results
        .filter(r => r.status === "fulfilled")
        .map(r => r.value);

    console.log("Fetched users:", validUsers.map(u => u.name));
    return validUsers;
}

async function getUsersWithPosts(userIds) {
    try {
        const users = await getMultipleUsers(userIds);

        const postPromises = users.map(user => getUserPosts(user.id));
        const postsResults = await Promise.allSettled(postPromises);

        return users.map((user, i) => ({
        ...user,
        posts: postsResults[i].status === "fulfilled" ? postsResults[i].value : [],
    }));
    } catch (err) {
        console.error("Error fetching users and posts:", err);
    }
}

(async () => {
    console.log("=== Single user fetch ===");
    const data = await getUserDataWithPostsAsync(1);
    console.log(data);
    console.log(createUserCard(data.user));

    console.log("\n=== Multiple users fetch ===");
    const manyUsers = await getMultipleUsers([1, 2, -3, 4]);
    console.log(manyUsers);

    console.log("\n=== User fetch with posts ===");
    const all = await getUsersWithPosts([1, 2, 3]);
    console.log(all);
})();














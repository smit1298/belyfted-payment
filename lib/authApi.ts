export const dummyLogin = async (username: string, password: string) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (username === "" || password === "") {
                reject("Missing credentials");
            } else {
                resolve({
                    username,
                    token: "dummy_token_123456789",
                });
            }
        }, 1200);
    });
};

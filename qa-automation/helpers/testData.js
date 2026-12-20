export function generateTestUser ({prefix= 'user', domain ='test.com'} ={}) {
    const random =Math.floor(Math.random()* 1000);
    const username = `{username}_${domain}`;

    return {
        username,
        email: `${username}@${domain}`,
        password: 'Test1234!',

    };

}
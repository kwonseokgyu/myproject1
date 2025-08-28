export const getPagination = (data = [], currentPage = 1, postsPerPage = 10) => {
    if (!data || !Array.isArray(data)) return { currentPosts: [], totalPage: 0 };

    const totalPage = Math.ceil(data.length / postsPerPage);
    const lastPost = currentPage * postsPerPage;
    const firstPost = lastPost - postsPerPage;
    const currentPosts = data.slice(firstPost, lastPost);

    return { currentPosts, totalPage };
};

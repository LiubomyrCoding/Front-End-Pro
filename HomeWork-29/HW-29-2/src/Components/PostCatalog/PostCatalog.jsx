import {useEffect, useState} from "react";

const PostCatalog = () => {
    const [posts, setPosts] = useState([]);

    const url = 'https://jsonplaceholder.typicode.com/posts'

    useEffect(() => {

        const fetchData = async () => {
            const res = await fetch(url)
            let user = await res.json();
            setPosts(user);
        }
        fetchData()
    }, [])

    return (
        <div className="posts">
            <ul className="posts__list">
                {posts.map((post, index) => (
                    <li key={index} className="posts_single-post" data-post-id="Id поста">
                        <h3 className="posts__post-title">{post.title}</h3>
                        <p className="posts__post-description">{post.body}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default PostCatalog;
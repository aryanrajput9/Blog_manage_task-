import React, { createContext, useEffect } from 'react'


export const BlogContext = createContext()

function Blogcontext({ children }) {
    const allBlogData = [
        {
            "id": "blog-001-react-hooks-guide",
            "title": "Getting Started with React Hooks",
            "category": ["React", "JavaScript", "Web Development"],
            "author": "Sarah Chen",
            "date": "2024-01-15",
            "readTime": "5 min read",
            "description": "Learn how React Hooks can simplify your component logic and make your code more reusable.",
            "content": "React Hooks were introduced in React 16.8 and allow developers to use state and lifecycle features without writing a class component. Hooks like useState and useEffect make code cleaner and easier to manage. They help reduce boilerplate and improve readability."
        },
        {
            "id": "blog-002-javascript-async-await",
            "title": "Understanding Async/Await in JavaScript",
            "category": ["JavaScript", "Async Programming"],
            "author": "John Doe",
            "date": "2024-02-10",
            "readTime": "6 min read",
            "description": "Master asynchronous programming in JavaScript using async and await with real-world examples.",
            "content": "Async/Await is a modern way to handle asynchronous operations in JavaScript. It is built on top of Promises and makes asynchronous code look synchronous. This improves readability and reduces callback hell. Using try/catch with async/await also makes error handling easier."
        },
        {
            "id": "blog-003-css-flexbox-guide",
            "title": "Mastering CSS Flexbox",
            "category": ["CSS", "Frontend", "Web Design"],
            "author": "Emily Watson",
            "date": "2024-03-05",
            "readTime": "4 min read",
            "description": "A complete guide to building responsive layouts using CSS Flexbox.",
            "content": "Flexbox is a one-dimensional layout system in CSS that helps align and distribute space among items in a container. It is widely used for creating responsive layouts. Properties like justify-content, align-items, and flex-direction give full control over layout design."
        }
    ]

    useEffect(() => {
        localStorage.setItem("post_blog_default", JSON.stringify(allBlogData))
    }, [])

    return (
        <BlogContext.Provider value={{ allBlogData }}>
            {children}
        </BlogContext.Provider>
    )
}

export default Blogcontext

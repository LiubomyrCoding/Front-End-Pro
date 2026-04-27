import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { BASE_URL} from "../../Api/api.js"

export const apiQuery = createApi({
    reducerPath: 'api',
    tagTypes: ['Elements'],
    baseQuery: fetchBaseQuery({
        baseUrl: BASE_URL,
    }),

    endpoints: (build) => ({

        getElement: build.query({
            query: () => '/products?limit=5',
            providesTags: () => [{ type: 'Elements', id: 'List' }]
        }),

        getProducts: build.query({
            query: () => '/products?limit=4',
            providesTags: () => [{ type: 'Elements', id: 'List' }]
        }),

        getSellingProducts: build.query({
            query: () => '/products?limit=4&skip=4',
            providesTags: () => [{ type: 'Elements', id: 'List' }]
        }),

        getProductsCategory: build.query({
            query: () => '/products?limit=4&skip=10',
            providesTags: () => [{ type: 'Elements', id: 'List' }]
        }),

        getComments: build.query({
            query: () => '/comments?limit=3',
            providesTags: () => [{ type: 'Elements', id: 'List' }]
        })


    //     createPost: build.mutation({
    //         query: (data) => ({
    //             url: 'posts',
    //             method: 'POST',
    //             body: {
    //                 userId: 1,
    //                 ...data
    //             }
    //         }),
    //         invalidatesTags: [{ type: 'Posts', id: 'LIST' }]
    //     }),
    //     getPostById: build.query({
    //         query: (postId= 1) => `posts/${postId}`
    //     }),
    //     deletePost: build.mutation({
    //         query: (id= 1) => ({
    //             url: `posts/${id}`,
    //             method: 'DELETE'
    //         }),
    //         invalidatesTags: [{type: 'Posts', id: 'LIST'}]
    //     })
    })
})

export const {
    useGetElementQuery,
    useGetProductsQuery,
    useGetSellingProductsQuery,
    useGetProductsCategoryQuery,
    useGetCommentsQuery} = apiQuery;
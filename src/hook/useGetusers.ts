import { useQuery } from "@tanstack/react-query"
import axiosinstance from "./axiosinstance"
import type { UsersResponse } from "../constant/usersType"


export const useGetusers = ()=>{
    const {data, status }= useQuery<UsersResponse>({
        queryKey:["user"],
        queryFn: async () =>{
            const response =await axiosinstance.get("/users")
            console.log("responses",data)
            return response.data

        }
    })

    return{
        users: data?.users || [],
        total: data?.total || 0,
        skip: data?.skip || 0,
        limit: data?.limit || 0,
        status
    }
}


import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { create } from "zustand"
import z from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useAuth } from "../../../context/Auth";



// type message = {
//     name: string,
//     age: number
// }


type cht = {
    message: string,
    setMessage: (val: string) => void
}
export const useChat = create<cht>()(set => ({
    message: "",
    setMessage: (val: string) => set(() => ({ message: val }))
}))

export default function ChatForm({ postPublicId }: { postPublicId: string }) {
    const [disabled, setDisabled] = useState(false);
    const { accessToken } = useAuth()

    const form = z.object({
        message: z.string().min(1, "type message"),

    })



    const values = useChat(state => state)

    type Form = z.infer<typeof form>;
    const { register, handleSubmit, setValue, reset, formState: { errors } } = useForm<Form>({
        resolver: zodResolver(form),
    })

    useEffect(() => {
        setValue("message", values.message)
    }, [values])
    const queryClenent = useQueryClient();

    const mutatePostComment = useMutation({
        mutationFn: async (form: Form) => {

            const response = await axios.post(`/api/posts/${postPublicId}/comments`, form, {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            });
            return response.data;
        },
        onSuccess: () => {
            queryClenent.invalidateQueries({
                queryKey: ["posts", postPublicId, "comments"],
            });
        },

    });


    const onSubmit = async (e: Form) => {
        try {
            setDisabled(true);
            const res = await mutatePostComment.mutateAsync(e);
            console.log(res)
            reset();

        } catch (error) {

            if (axios.isAxiosError(error)) {
                if (error.response) {
                    console.log(error.response)
                }
            }
        } finally {
            setDisabled(false)
        }
    }
    // disabled={!!errors.chat}


    return <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-1'>
        <textarea  {...register("message")}
            placeholder='message...'
            className={`w-full placeholder:text-gray-400 bg-gray-600 rounded-md px-4 py-2
                            outline-none border ${errors.message ? "border-red-500" : "border-gray-500"}  focus:border-pink-300 text-gray-100`} />
        {errors.message && <span className='text-xs text-red-500'> {errors.message.message}</span>}
        <button type='submit'
            disabled={disabled}
            className='flex mt-3 items-center justify-center px-4 py-1 rounded-sm  disabled:bg-gray-500
                                             text-white font-semibold cursor-pointer bg-pink-500 hover:bg-pink-600 active:bg-pink-700 ml-auto transition-colors duration-200'>
            Send
        </button>

    </form>
}
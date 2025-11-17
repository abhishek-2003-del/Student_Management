import axiosConfig from "./axiosConfig";



export const createToDo = async(reqBody)=>{
    return await axiosConfig('post','http://localhost:3000/student',reqBody)
}

export const getStudentData = async () =>{
    return await axiosConfig('get','http://localhost:3000/student',"")
}

export const deleteStudent = async (id) =>{
    return await axiosConfig('delete',`http://localhost:3000/student/${id}`,"")
}

export const updateStudent = async (id, reqBody) => {
    return await axiosConfig("put", `http://localhost:3000/student/${id}`, reqBody);
};
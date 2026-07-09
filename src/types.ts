export type TaskItem={
    id:number,
    text:string,
}

export type TaskProps={
    task:TaskItem,
    updateTask:(id:number,text:string)=>void,
    deleteTask:(id:number)=>void,
}
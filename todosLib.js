{
    "task"; "Buy groceries",
    "completed"; false,
    "dueDate"; "2025-08-30"
}
function getAll() {
    return todosArray;
}

if (require.main === module) {
    console.log("getAll called:", getAll());
}
const ToDos = {
    getAll,
    addOne,
    findById,
    updateOneById,
    deleteOneById
};

module.exports = ToDos;
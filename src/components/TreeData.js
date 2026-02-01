const data = [
    { "id": 1, "name": "Parent 1", "parentId": null },
    { "id": 2, "name": "Child 1.1", "parentId": 1 },
    { "id": 3, "name": "Child 1.2", "parentId": 1 },
    { "id": 4, "name": "Parent 2", "parentId": null },
    { "id": 5, "name": "Child 2.1", "parentId": 4 },
    { "id": 6, "name": "Child 1.1.1", "parentId": 2 }
]

let newData = [];
for (let it of data) {
    if (it.parentId === null) {
        newData.push({ ...it, "childern": [] });
    }
    else {
        newData.forEach(item => {
            if (item?.id === it.parentId) {
                item.childern.push({ ...it, "childern": [] });
            }
        })
    }
}

export default newData;
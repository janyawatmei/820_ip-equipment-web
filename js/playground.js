const camera = {
    id: "1",
    name: "กล้อง Canon EOS R50",
    category: "กล้อง",
    status: "lost",
};
function countAvailable(list) {
    return list.filter((item) => item.status === "available").length;
}
countAvailable(camera);
console.log(camera.nmae);
export {};

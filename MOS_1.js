const course1 = { name: "fdds" };
const course2 = { name: "fddsdfsv" };

const map = new Map();
map.set(course1, { courseId: "l1" });
map.set(course2, { courseId: "l2" });

map.forEach((value, key) => console.log("key",key,'value',value));
console.log(map);

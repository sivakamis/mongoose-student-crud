const mongoose = require('mongoose');

mongoose.connect("mongodb://localhost:27017/testdb")
.then(async () => {
    const person = mongoose.model("person", { name: String, age: Number, city: String });

    // Insert docs
    await person.create({ name: "dharsan", age: 25, city: "coimbatore" });
    await person.create({ name: "sivakami", age: 19, city: "coimbatore" });
    await person.create({ name: "madhumitha", age: 28, city: "madurai" });
    await person.create({ name: "dhanusri", age: 21, city: "chennai" });
    await person.create({ name: "visali", age: 18, city: "usa" });
    await person.create({ name: "adhi", age: 22, city: "newyork" });

    console.log("Six students inserted successfully");

    const allstu = await person.find();
    console.log("All students:", allstu);

    const stuincovai = await person.find({ city: "coimbatore" });
    console.log("Students in Coimbatore:", stuincovai);

    const gtage = await person.find({ age: { $gte: 21 } });
    console.log("Age >= 21:", gtage);

    const ascname = await person.find().sort({ name: 1 });
    console.log("Sorted by name (asc):", ascname);

    await person.updateOne({ name: "visali" }, { city: "sathyamangalam" });
    console.log("Visali's city changed to sathyamangalam");

    await person.updateOne({ name: "dhanusri" }, { age: 23 });
    console.log("Dhanusri's age changed to 23");

    await person.deleteMany({ age: { $lte: 20 } });
    console.log("Students with age <= 20 deleted");

    const stud = await person.find();
    console.log("Final students list:", stud);

    await mongoose.disconnect();
})
.catch(err => console.error(err));

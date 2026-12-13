import Products from "../module/Usermodule.js";
export const signUp = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ message: "name, Name and password required" });
  }
  Products.create(req.body)
    .then((employee) => res.json(employee))
    .catch((err) => res.json(err));
};
export const login = (req, res) => {
  const { email, password } = req.body;
  Products.findOne({ email: email }).then((result) => {
    if (result) {
      if (result.password == password) {
        res.json({ status: true, message: "Success", data: result });
      } else {
        res.json({ status: false, message: "Password invalid" });
      }
    } else {
      res.json({ status: false, message: "not record" });
    }
  });
};
export const AllData = async (req, res) => {
  const data = await Products.find();
  res.json({data})
};
export const FindDataId = async (req, res) => {
  const data = await Products.findById(req.params.id);
  res.json(data);
};

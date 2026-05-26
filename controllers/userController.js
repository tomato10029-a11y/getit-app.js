// 임시 데이터 (In-Memory)
let users = [];
let nextId = 1;

// 전체 조회
export const getAllUsers = (req, res) => {
  res.status(200).json({ data: users });
};

// 단일 조회
export const getUserById = (req, res) => {
  const id = Number(req.params.id);
  const user = users.find(u => u.id === id);
  if (!user) {
  return res.status(404).json({ error: 'User not found' });
  }
  // else
  res.json({ data: user });
};

// 생성
export const createUser = (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }
  const newUser = { id: nextId++, name, email };
  users.push(newUser);
  res.status(201).json({ data: newUser });
};

// 전체 교체 (PUT)
export const replaceUser = (req, res) => {
  const id = Number(req.params.id);  // URI 파라미터 값으로 id값을 받음
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return res.status(404).json({ error: 'User not found' });
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }
  users[index] = { id, name, email };
  res.json({ data: users[index] });
};

// 일부 수정 (PATCH)
export const updateUser = (req, res) => {
  const id = Number(req.params.id);  // URI 파라미터 값으로 id값을 받음
  const user = users.find(u => u.id === id);  // id값을 이용하여 user를 찾아옴
  if (!user) return res.status(404).json({ error: 'User not found' });  // user가 없다면? 404 Not Found
  const { name, email } = req.body;  // 이름과 이메일을 body로 받아옴
  if (name) user.name = name;  // name을 받아왔다면? -> user.name에 받아온 name을 덮어씀
  if (email) user.email = email;  // email을 받아왔다면? -> user.email에 받아온 email을 덮어씀
  res.json({ data: user });  // json형태로 user를 response 해줌
};

// 삭제
export const deleteUser = (req, res) => {
  const id = Number(req.params.id);
  // id가 같은 값이 없다면 404 Not found를 줘야 하지 않을까?
  users = users.filter(u => u.id !== id);
  res.status(204).send(); // No Content
};

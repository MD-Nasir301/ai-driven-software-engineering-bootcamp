// enum

// set of fixex string leteral এক জায়গায় রাখে

enum UserRole {
  Admin = "Admin",
  Editor = "Editor",
  Viewer = "Viewer",
}

const canEdit = (role: UserRole) => {
  if (role === UserRole.Admin || role === UserRole.Editor) {
    return true;
  } else return false;
};

const result = canEdit(UserRole.Admin)
console.log(result)

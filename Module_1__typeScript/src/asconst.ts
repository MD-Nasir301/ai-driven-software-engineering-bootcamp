const UserRoles = {
  admin: "Admin",
  editor: "editor",
  viewer: "viewer",
} as const;




const canEdit = (role:typeof UserRoles[keyof typeof UserRoles]) => {
  if (role === UserRoles.admin || role === UserRoles.editor) {
    return true;
  } else return false;
};

console.log(canEdit(UserRoles.admin))

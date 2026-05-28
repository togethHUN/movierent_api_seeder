import db from '../../app/models/modrels.js';

async function up({context: QueryInterface}) {
  if(db.User) {
    await db.User.bulkCreate([
      {name: "Mari", email: "mari@example.com", password: "$2a$10$E0.BR7drJIU4GJNZFW6/QOVjqBretAdWKgHVXNL8tFAUghE.CZooS", roleId: 0}
    ]);
  }else {
    await QueryInterface.bulkInsert('users', [

    ]);
  }

}

async function down({context: QueryInterface}) {
  await QueryInterface.bulkDelete('users');
}

export { up, down }

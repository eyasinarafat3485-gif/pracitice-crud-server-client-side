import UsersTable from "../components/UsersTable";
import getUsers from "../lib/data";

const UsersPage = async() => {
    const users= await getUsers();
    return (
        <div>
            <h2>UsersPage are here: {users.length}</h2>
            <UsersTable users={users}></UsersTable>
        </div>
    );
};

export default UsersPage;
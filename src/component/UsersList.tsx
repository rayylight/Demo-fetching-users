
import { useGetusers } from "../hook/useGetusers";
import UsersCard from "./UsersCard";



const UsersList= () => {
    const {users} =useGetusers()


    return(

 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
{users.map((user) => (
<UsersCard key={user.id} user={user} />
))}
</div>
);
};

export default UsersList;



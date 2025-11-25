import type { User } from "../constant/usersType";




interface UsersCardprops {
    user:User;
}

const UsersCard= ({ user }:UsersCardprops) => {
    return (
        <div className="p-5 rounded-2xl bg-blue-200 shadow-md flex flex-col gap-4 hover:shadow-lg transition-all">
<img
src={user.image}
alt={user.firstName}
className="w-28 h-28 rounded-full object-cover mx-auto"
/>


<h2 className="text-xl font-semibold text-center">
{user.firstName} {user.lastName}
</h2>


<p className="text-sm text-gray-500 text-center">{user.email}</p>


<div className="text-center text-gray-600 text-sm">
<p>{user.company?.title}</p>
<p className="font-medium">{user.company?.name}</p>
</div>


<button className="px-4 py-2 bg-blue-600 text-white rounded-xl mt-2 w-full">
View Profile
</button>
</div>
    )
};

export default UsersCard;
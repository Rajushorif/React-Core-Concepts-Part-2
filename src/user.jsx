import { use } from "react"

export default function users({fetchUsers}) {
    
    const Users = use(fetchUsers)
    return(
    <div className="card">
          <h3>
           Users: {users.length}
            </h3>

        </div>
      
            

    )
}
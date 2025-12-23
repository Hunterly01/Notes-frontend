import { Link } from "react-router";

const Login = () =>{

    return(
        <div className="max-w-md mx-auto bg-black border border-gray-100 rounded-lg p-6 mt-10">
            <h2 className="text-2xl font-bold text-center mb-4">Login</h2>
            <input type="text"
                   placeholder="email"
                   className="w-full bg-black border border-gray-600  text-white p-2 mb-4 rounded-md"
                     />
            <input type="password"
                   placeholder="Password"
                   className="w-full bg-black border border-gray-600  text-white p-2 mb-4 rounded-md"
                     />
            <button type="Submit" className="w-full bg-white text-black py2 rounded-md hover:bg-gray-200">Login</button>  
            <p className="text-center mt-4 text-gray-400">
                Don't have an account?
                <Link to ="/register" className="text-white hover:text-gray-300">Register</Link>
                </p>     
        </div>
    )

}

export default Login;
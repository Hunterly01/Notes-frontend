import{ Link } from "react-router";

const Register = () => {

    return (
        <div className="max-w-md mx-auto bg-black border border-gray-100 rounded-lg p-6 mt-10">
            <h2 className="text-2xl font-bold text-center mb-4">Register</h2>
            <input type="text"
                   placeholder="firstName"
                   className="w-full bg-black border border-gray-600  text-white p-2 mb-4 rounded-md"
                     />
            <input type="lastName"
                   placeholder="lastName"
                   className="w-full bg-black border border-gray-600  text-white p-2 mb-4 rounded-md"
                     />
            <input type="email"
                   placeholder="email"
                   className="w-full bg-black border border-gray-600  text-white p-2 mb-4 rounded-md"
                     />
            <input type="password"
                   placeholder="password"
                   className="w-full bg-black border border-gray-600  text-white p-2 mb-4 rounded-md"
                     />
            <button type="Submit" className="w-full bg-white text-black py2 rounded-md hover:bg-gray-200">Login</button>  
            <p className="text-center mt-4 text-gray-400">
                Already have an account?
                <Link to ="/" className="text-white hover:text-gray-300">Login</Link>
                </p>     
        </div>

    )
}
export default Register;    
import { loginUser } from "../repository/login";

export default function LoginPage() {
  return (
    <>
      <form class="mx-auto w-60" onSubmit={handleLogin('hdieter@htl-ferlach.at', '123456')}>
        <label htmlFor="email">Email</label>
        <input type="text" id="email" name="email" />
        <label htmlFor="password">Password</label>
        <input type="password" id="password" name="password" />
        <button className="text-center from-[#7E4BB8] from-10% to-[#4B7CDC] to-90% text-gray-100" type="submit">Login</button>
      </form>
    </>
  )
}
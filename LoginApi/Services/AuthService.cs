namespace LoginApi.Services
{
    public class AuthService
    {
        public bool Login(string usuario, string password)
        {
            return usuario == "admin"
                && password == "123456";
        }
    }
}
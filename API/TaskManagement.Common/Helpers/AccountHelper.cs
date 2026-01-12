using System;
using System.Security.Cryptography;

namespace TaskManagement.Common.Helpers
{
    public class HashSalt
    {
        public string Hash { get; set; }
        public string Salt { get; set; }
    }

    public class AccountHelper
    {
        public static HashSalt Encrypt(string password, string encryptionKey)
        {
            Random r = new Random();
            var saltBytes = new byte[r.Next(10, 64)];
            var provider = new RNGCryptoServiceProvider();
            provider.GetBytes(saltBytes);
            var salt = Convert.ToBase64String(saltBytes);
            var rfc2898DeriveBytes = new Rfc2898DeriveBytes(password + encryptionKey, saltBytes, 10000);
            var hashPassword = Convert.ToBase64String(rfc2898DeriveBytes.GetBytes(256));

            return new HashSalt { Hash = hashPassword, Salt = salt };
        }

        public static bool VerifyPassword(string password, string salt, string expectedHash, string encryptionKey)
        {
            var saltBytes = Convert.FromBase64String(salt);
            using (var rfc2898DeriveBytes = new Rfc2898DeriveBytes(password + encryptionKey, saltBytes, 10000))
            {
                var computedHash = rfc2898DeriveBytes.GetBytes(256);
                var expectedHashBytes = Convert.FromBase64String(expectedHash);
                return ConstantTimeEquals(computedHash, expectedHashBytes);
            }
        }

        private static bool ConstantTimeEquals(byte[] a, byte[] b)
        {
            if (a == null || b == null || a.Length != b.Length)
            {
                return false;
            }

            int diff = 0;
            for (int i = 0; i < a.Length; i++)
            {
                diff |= a[i] ^ b[i];
            }

            return diff == 0;
        }
    }
}

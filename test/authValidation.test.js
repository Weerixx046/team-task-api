process.env.JWT_SECRET = 'test-secret';
process.env.JWT_EXPIRES_IN = '1h';

const bcrypt = require('bcrypt');
const authRepo = require('../src/repositories/authRepo');
const authService = require('../src/services/authService');

const fake_id = 'u-1';
const fake_name = 'fake-name';
const fake_email = 'fake@email.com';
const fake_password = '1234567';

const invalid_email = 'not-an-email';
const invalid_pass = '1234';


jest.mock('../src/repositories/authRepo');
describe("Validation Auth Service",()=>{
    beforeEach(()=>{
        jest.clearAllMocks();
    });

    //Register
    
    it("Register(Happy) shoud create user without returning hashed password",async()=>{
        authRepo.findUserByEmail.mockResolvedValue(null);
        authRepo.register.mockResolvedValue({
            id : fake_id,
            name : fake_name,
            email : fake_email
        });

        const user = await authRepo.register({
            name : fake_name,
            email : fake_email,
            password : fake_password
        });

        expect(user).toEqual({ id: fake_id, name: fake_name, email: fake_email });
        expect(user).not.toHaveProperty('password_hash');
    });

    it(`Register(Unhappy) should reject name is null ("") with 400`,async()=>{
        await expect(authService.register({
            name : "",
            email : fake_email,
            password : fake_password
        })).rejects.toMatchObject({statusCode : 400});
    });

    it(`Register(Unhappy) should reject name : " " with 400)`,async()=>{
        await expect(authService.register({
            name : " ",
            email : fake_email,
            password : fake_password
        })).rejects.toMatchObject({statusCode : 400});
    });

    it("Register(Unhappy) should reject email is null with 400",async()=>{
        await expect(authService.register({
            name : fake_name,
            email : "",
            password : fake_password
        })).rejects.toMatchObject({statusCode : 400});
    });

    it("Register(Unhappy) should reject invalid email format  with 400",async()=>{
        await expect(authService.register({
            name : fake_name,
            email : invalid_email,
            password : fake_password
        })).rejects.toMatchObject({statusCode : 400});
    });
    

    it("Register(Unhappy) should reject email already exists with 409",async()=>{
        authRepo.findUserByEmail.mockResolvedValue({
            id : fake_id,
            email : fake_email // mock this email have inserted to DB.
        });

        await expect(authService.register({
            name : fake_name,
            email : fake_email,
            password : fake_password
        })).rejects.toMatchObject({statusCode : 409});
    });

    it("Register(Unhappy) should reject password is shorter than 6 letters with 400",async()=>{
        await expect(authService.register({
            name : fake_name,
            email : fake_email,
            password : invalid_pass
        })).rejects.toMatchObject({statusCode : 400});
    });

    it("Register(Unhappy) should reject password is null  with 400",async()=>{
        await expect(authService.register({
            name : fake_name,
            email : fake_email,
            password : ""
        })).rejects.toMatchObject({statusCode : 400});
    });
   
    //LOGIN
    it("Login(Happy) should return token and user when credentials match. ",async()=>{
        const hash = await bcrypt.hash(fake_password,10);
        authRepo.findUserByEmail.mockResolvedValue({
            id : fake_id,
            name : fake_name,
            email : fake_email, // mock this email have inserted to DB.
            password_hash : hash
        });

        const result = await authService.login({
            email : fake_email,
            password : fake_password
        });

        expect(result).toHaveProperty('token');
        expect(result.user).toEqual({ id: fake_id, name: fake_name, email: fake_email });
        expect(result.user).not.toHaveProperty('password_hash');
    });

    it("Login(Unhappy) should reject email is null with 400",async()=>{
        await expect(authService.login({
            email : "",
            password : fake_password
        })).rejects.toMatchObject({statusCode : 400});
    });

    it("Login(Unhappy) should reject password is null with 400",async()=>{
        await expect(authService.login({
            email : fake_email,
            password : ""
        })).rejects.toMatchObject({statusCode : 400});
    });

    it("Login(Unhappy) should reject password is null with 400",async()=>{
        await expect(authService.login({
            email : fake_email,
            password : ""
        })).rejects.toMatchObject({statusCode : 400});
    });

    it("Login(Unhappy) should reject email doesn't match with 401",async()=>{
        authRepo.findUserByEmail.mockResolvedValue(null);

        await expect(authService.login({
            email : fake_email,
            password : fake_password
        })).rejects.toMatchObject({statusCode : 401});
    });

    it("Login(Unhappy) should reject password doesn't match with 401",async()=>{
        const hash = await bcrypt.hash(fake_password,10);
        authRepo.findUserByEmail.mockResolvedValue({email : fake_email,password_hash : hash});
        
        await expect(authService.login({
            email : fake_email,
            password : "wrong-password"
        })).rejects.toMatchObject({statusCode : 401});
    });


});
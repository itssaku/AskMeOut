
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from"../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Checkbox } from "../ui/checkbox";
import { Brain, Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import { useToast } from "../../hooks/use-toast";

import axios from "../../lib/axios"; // wherever your axios.js is

export const AuthModal = ({ isOpen, onClose, onAuthSuccess }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
    board: "",
    class: "",
    preparingFor: []
  });

  const { toast } = useToast();

  const handleLogin = async (e) => {
    e.preventDefault();
    
    const res= await  axios.post("/user/login",  loginData, {
      withCredentials: true,  // ⬅️ This is required for cookies
    });
    
    if(res.data.success ){

       //then create cookie 
    toast({
      title: "Login Successful!",
      description: "Welcome back to DoubtSolver",
    });
    onAuthSuccess();  //redirect to landing page
    onClose();

    }

    else{


      toast({
        title: "Login UnSuccessful!",
        description: res.data.error,
      });


    }

   
  };

  const handleSignup = async(e) => {
    e.preventDefault();

    try {
      const response= await axios.post("/user/signup", signupData); //post request on /signup with data =>signupData
      console.log("User created", response.data);


      loginData.email=signupData.email;
      loginData.password=signupData.password;


      const res= await  axios.post("/user/login",  loginData, {
        withCredentials: true,  // ⬅️ This is required for cookies
      });
      

    
     

        if(res.data.success){

          
        onAuthSuccess?.();
    
        onClose?.();

        }

        else{

          toast({
            title: "Signup UnSuccessful!",
            description: res.data.error,
          });
    


        }

    
      
     
    } 


    catch (error) {
      console.error("Signup error:", error.response?.data || error.message);

       // ❗ Optional: show error toast
    toast({
      title: "Signup failed",
      description: error.response?.data?.message || "Something went wrong.",
    });
    }


  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader className="text-center">
          <div className="flex items-center justify-center mb-4">
            <Brain className="h-10 w-10 text-gradient" />
          </div>
          <DialogTitle className="text-2xl font-bold">
            Welcome to <span className="text-gradient">DoubtSolver</span>
          </DialogTitle>
          <DialogDescription>
            Join thousands of students mastering subjects with AI-powered learning
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>

          <TabsContent value="login" className="space-y-4">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="login-email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="Enter your email"
                    className="pl-10"
                    value={loginData.email}
                    onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="login-password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="pl-10 pr-10"
                    value={loginData.password}
                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full px-3"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              <Button type="submit" variant="gradient" className="w-full">Login</Button>
            </form>

            <div className="text-center">
              <Button variant="link" className="text-sm">Forgot password?</Button>
            </div>
          </TabsContent>

          <TabsContent value="signup" className="space-y-4">
            <form onSubmit={handleSignup} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signup-name">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="signup-name"
                    type="text"
                    placeholder="Enter your full name"
                    className="pl-10"
                    value={signupData.name}
                    onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="Enter your email"
                    className="pl-10"
                    value={signupData.email}
                    onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="signup-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    className="pl-10 pr-10"
                    value={signupData.password}
                    onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full px-3"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="board">Board</Label>
                  <Select value={signupData.board} onValueChange={(value) => setSignupData({ ...signupData, board: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Board" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cbse">CBSE</SelectItem>
                      <SelectItem value="icse">ICSE</SelectItem>
                      <SelectItem value="state">State Board</SelectItem>
                      <SelectItem value="ib">IB</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="class">Class</Label>
                  <Select value={signupData.class} onValueChange={(value) => setSignupData({ ...signupData, class: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Class" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="9">9</SelectItem>
                      <SelectItem value="10">10</SelectItem>
                      <SelectItem value="11">11</SelectItem>
                      <SelectItem value="12">12</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Preparing For</Label>
                <div className="flex flex-wrap gap-4">
                  {["JEE", "NEET", "Boards"].map((exam) => (
                    <div key={exam} className="flex items-center space-x-2">
                      <Checkbox
                        id={exam.toLowerCase()}
                        checked={signupData.preparingFor.includes(exam)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSignupData(prev => ({ ...prev, preparingFor: [...prev.preparingFor, exam] }));
                          } else {
                            setSignupData(prev => ({ ...prev, preparingFor: prev.preparingFor.filter(e => e !== exam) }));
                          }
                        }}
                      />
                      <Label htmlFor={exam.toLowerCase()} className="text-sm font-normal">{exam}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <Button type="submit" variant="gradient" className="w-full">Sign Up</Button>
            </form>
          </TabsContent>
        </Tabs>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
          </div>
        </div>

        <Button variant="outline" className="w-full">
          <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
            <path d="..." fill="#4285F4" />
            <path d="..." fill="#34A853" />
            <path d="..." fill="#FBBC05" />
            <path d="..." fill="#EA4335" />
          </svg>
          Continue with Google
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal
;
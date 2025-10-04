import { Link, useNavigate, useLocation } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Logo from "@/components/logo";
import { useMutation } from "@tanstack/react-query";
import { verifyOTPMutationFn, resendOTPMutationFn } from "@/lib/api";
import { toast } from "@/hooks/use-toast";
import { Loader, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";

const VerifyOTP = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);
  
  const email = location.state?.email;

  const { mutate: verifyOTP, isPending: isVerifyPending } = useMutation({
    mutationFn: verifyOTPMutationFn,
  });

  const { mutate: resendOTP, isPending: isResendPending } = useMutation({
    mutationFn: resendOTPMutationFn,
  });

  const formSchema = z.object({
    otp: z
      .string()
      .length(6, "OTP must be 6 digits")
      .regex(/^\d{6}$/, "OTP must contain only numbers"),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      otp: "",
    },
  });

  // Countdown timer for resend OTP
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  // Redirect if no email in state
  useEffect(() => {
    if (!email) {
      navigate("/signup-with-otp");
    }
  }, [email, navigate]);

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    if (!email || isVerifyPending) return;
    
    verifyOTP(
      { email, otp: values.otp },
      {
        onSuccess: () => {
          toast({
            title: "Email Verified",
            description: "Your account has been successfully verified!",
          });
          // Navigate to sign-in or dashboard
          navigate("/");
        },
        onError: (error: any) => {
          console.log(error);
          toast({
            title: "Verification Failed",
            description: error.response?.data?.message || "Invalid or expired OTP. Please try again.",
            variant: "destructive",
          });
        },
      }
    );
  };

  const handleResendOTP = () => {
    if (!email || !canResend || isResendPending) return;

    resendOTP(
      { email },
      {
        onSuccess: () => {
          toast({
            title: "OTP Sent",
            description: "A new verification code has been sent to your email.",
          });
          setCountdown(60);
          setCanResend(false);
        },
        onError: (error: any) => {
          console.log(error);
          toast({
            title: "Error",
            description: error.response?.data?.message || "Failed to resend OTP. Please try again.",
            variant: "destructive",
          });
        },
      }
    );
  };

  if (!email) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <div className="flex items-center gap-2 self-center font-medium">
          <Logo />
          Sprintify.
        </div>
        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-xl">Verify Your Email</CardTitle>
              <CardDescription>
                We've sent a 6-digit verification code to{" "}
                <span className="font-medium text-foreground">{email}</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                  <div className="grid gap-6">
                    <div className="grid gap-2">
                      <FormField
                        control={form.control}
                        name="otp"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="dark:text-[#f1f7feb5] text-sm">
                              Verification Code
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="000000"
                                className="!h-[48px] text-center text-lg tracking-widest"
                                maxLength={6}
                                {...field}
                                onChange={(e) => {
                                  // Only allow numbers
                                  const value = e.target.value.replace(/\D/g, "");
                                  field.onChange(value);
                                }}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button
                        type="submit"
                        disabled={isVerifyPending}
                        className="w-full"
                      >
                        {isVerifyPending && (
                          <Loader className="animate-spin mr-2" />
                        )}
                        Verify Email
                      </Button>

                      <div className="text-center text-sm">
                        <span className="text-muted-foreground">
                          Didn't receive the code?{" "}
                        </span>
                        {canResend ? (
                          <Button
                            type="button"
                            variant="link"
                            className="p-0 h-auto font-medium"
                            onClick={handleResendOTP}
                            disabled={isResendPending}
                          >
                            {isResendPending && (
                              <RefreshCw className="animate-spin mr-1 h-3 w-3" />
                            )}
                            Resend OTP
                          </Button>
                        ) : (
                          <span className="text-muted-foreground">
                            Resend in {countdown}s
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-center text-sm">
                      Want to use a different email?{" "}
                      <Link
                        to="/signup-with-otp"
                        className="underline underline-offset-4"
                      >
                        Go back
                      </Link>
                    </div>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default VerifyOTP;
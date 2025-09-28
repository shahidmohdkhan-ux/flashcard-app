import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { UserCircle, Mail, Phone, MapPin, ArrowLeft, Edit } from "lucide-react";
import Link from "next/link";

export default async function ProfilePage() {
  // Protect the route - redirect if not authenticated
  const { userId } = await auth();
  if (!userId) {
    redirect("/");
  }

  // Get the current user data
  const user = await currentUser();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Profile
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Manage your account information and preferences
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Link>
          </Button>
        </div>

        {/* Profile Card */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile Image & Basic Info */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserCircle className="h-5 w-5" />
                Profile Picture
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="mb-4">
                {user?.imageUrl ? (
                  <img
                    src={user.imageUrl}
                    alt="Profile"
                    className="w-32 h-32 rounded-full border-4 border-gray-200 mx-auto"
                  />
                ) : (
                  <div className="w-32 h-32 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center mx-auto">
                    <UserCircle className="w-16 h-16 text-gray-500" />
                  </div>
                )}
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {user?.firstName} {user?.lastName}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                {user?.emailAddresses[0]?.emailAddress}
              </p>
              <Button variant="outline" className="w-full">
                <Edit className="h-4 w-4 mr-2" />
                Update Picture
              </Button>
            </CardContent>
          </Card>

          {/* Detailed Information */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Account Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Personal Information */}
              <div>
                <h4 className="text-lg font-semibold mb-4">Personal Information</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      First Name
                    </label>
                    <p className="mt-1 p-2 bg-gray-50 dark:bg-gray-800 rounded-md">
                      {user?.firstName || "Not provided"}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Last Name
                    </label>
                    <p className="mt-1 p-2 bg-gray-50 dark:bg-gray-800 rounded-md">
                      {user?.lastName || "Not provided"}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Username
                    </label>
                    <p className="mt-1 p-2 bg-gray-50 dark:bg-gray-800 rounded-md">
                      {user?.username || "Not set"}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      User ID
                    </label>
                    <p className="mt-1 p-2 bg-gray-50 dark:bg-gray-800 rounded-md text-xs font-mono">
                      {user?.id}
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div>
                <h4 className="text-lg font-semibold mb-4">Contact Information</h4>
                <div className="space-y-4">
                  {user?.emailAddresses.map((email, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-md">
                      <Mail className="h-5 w-5 text-gray-500" />
                      <div className="flex-1">
                        <p className="font-medium">{email.emailAddress}</p>
                        <p className="text-xs text-gray-500">
                          {email.verification?.status === "verified" ? "Verified" : "Unverified"} • 
                          {index === 0 ? " Primary" : " Secondary"}
                        </p>
                      </div>
                      <Badge variant={email.verification?.status === "verified" ? "default" : "secondary"}>
                        {email.verification?.status === "verified" ? "Verified" : "Pending"}
                      </Badge>
                    </div>
                  ))}
                  
                  {user?.phoneNumbers?.length > 0 ? (
                    user.phoneNumbers.map((phone, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-md">
                        <Phone className="h-5 w-5 text-gray-500" />
                        <div className="flex-1">
                          <p className="font-medium">{phone.phoneNumber}</p>
                          <p className="text-xs text-gray-500">
                            {phone.verification?.status === "verified" ? "Verified" : "Unverified"} • Phone
                          </p>
                        </div>
                        <Badge variant={phone.verification?.status === "verified" ? "default" : "secondary"}>
                          {phone.verification?.status === "verified" ? "Verified" : "Pending"}
                        </Badge>
                      </div>
                    ))
                  ) : (
                    <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-md">
                      <Phone className="h-5 w-5 text-gray-500" />
                      <p className="text-gray-500">No phone number added</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Account Settings */}
              <div>
                <h4 className="text-lg font-semibold mb-4">Account Settings</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-md">
                    <div>
                      <p className="font-medium">Two-Factor Authentication</p>
                      <p className="text-xs text-gray-500">Add an extra layer of security</p>
                    </div>
                    <Badge variant={user?.twoFactorEnabled ? "default" : "secondary"}>
                      {user?.twoFactorEnabled ? "Enabled" : "Disabled"}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-md">
                    <div>
                      <p className="font-medium">Account Created</p>
                      <p className="text-xs text-gray-500">
                        {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Unknown"}
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-md">
                    <div>
                      <p className="font-medium">Last Updated</p>
                      <p className="text-xs text-gray-500">
                        {user?.updatedAt ? new Date(user.updatedAt).toLocaleDateString() : "Unknown"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg">
            <Edit className="h-4 w-4 mr-2" />
            Edit Profile
          </Button>
          <Button variant="outline" size="lg">
            Change Password
          </Button>
          <Button variant="outline" size="lg">
            Privacy Settings
          </Button>
        </div>
      </div>
    </div>
  );
}

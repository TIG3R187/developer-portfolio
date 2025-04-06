
import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { Message } from '@shared/schema';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/hooks/use-toast';
import { FaCheck, FaEnvelope, FaSpinner } from 'react-icons/fa';

const AdminPage = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const authMutation = useMutation({
    mutationFn: async (password: string) => {
      const response = await apiRequest({
        method: 'POST',
        url: '/api/admin/auth',
        data: { password }
      });
      return response;
    },
    onSuccess: (data) => {
      if (data.success) {
        setIsAuthenticated(true);
        toast({
          title: 'Authenticated',
          description: 'Welcome to the admin panel',
        });
      } else {
        toast({
          title: 'Authentication Failed',
          description: 'Invalid password',
          variant: 'destructive',
        });
      }
    },
    onError: (error) => {
      console.error('Authentication error:', error);
      toast({
        title: 'Error',
        description: 'Failed to authenticate',
        variant: 'destructive',
      });
    },
  });

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    authMutation.mutate(password);
  };

  // Query to fetch messages
  const { data: messages = [], isLoading } = useQuery<Message[]>({
    queryKey: ['/api/messages'],
    enabled: isAuthenticated,
  });

  // Mutation to mark message as read
  const markAsReadMutation = useMutation({
    mutationFn: (id: number) => apiRequest({
      method: 'POST',
      url: `/api/messages/${id}/read`
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/messages'] });
      toast({
        title: 'Success',
        description: 'Message marked as read',
      });
    },
    onError: (error) => {
      console.error('Error marking message as read:', error);
      toast({
        title: 'Error',
        description: 'Failed to mark message as read',
        variant: 'destructive',
      });
    },
  });

  const handleMarkAsRead = (id: number) => {
    markAsReadMutation.mutate(id);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Toaster />
        <div className="w-full max-w-md p-8 bg-card rounded-lg shadow-lg">
          <h1 className="text-2xl font-bold text-center mb-6">Admin Login</h1>
          <form onSubmit={handleAuth} className="space-y-4">
            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-1">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 bg-background border border-gray-700 rounded-lg"
                placeholder="Enter admin password"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-primary text-white rounded-lg font-medium"
              disabled={authMutation.isPending}
            >
              {authMutation.isPending ? (
                <span className="flex items-center justify-center">
                  <FaSpinner className="animate-spin mr-2" />
                  Authenticating...
                </span>
              ) : (
                'Login'
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <Toaster />
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-400 mt-1">View and manage contact form submissions</p>
        </header>

        <div className="bg-card rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <FaEnvelope className="mr-2" /> Contact Messages
          </h2>

          {isLoading ? (
            <div className="flex justify-center items-center py-12">
              <FaSpinner className="animate-spin text-3xl text-primary" />
            </div>
          ) : messages && messages.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="py-3 px-4 text-left">ID</th>
                    <th className="py-3 px-4 text-left">Name</th>
                    <th className="py-3 px-4 text-left">Email</th>
                    <th className="py-3 px-4 text-left">Message</th>
                    <th className="py-3 px-4 text-left">Date</th>
                    <th className="py-3 px-4 text-left">Status</th>
                    <th className="py-3 px-4 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {messages.map((message: Message) => (
                    <tr key={message.id} className="border-b border-gray-700">
                      <td className="py-4 px-4">{message.id}</td>
                      <td className="py-4 px-4">{message.name}</td>
                      <td className="py-4 px-4">
                        <a href={`mailto:${message.email}`} className="text-primary hover:underline">
                          {message.email}
                        </a>
                      </td>
                      <td className="py-4 px-4">
                        <div className="max-w-xs truncate">{message.message}</div>
                      </td>
                      <td className="py-4 px-4">
                        {new Date(message.createdAt ? message.createdAt.toString() : Date.now()).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            message.isRead
                              ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100'
                              : 'bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-100'
                          }`}
                        >
                          {message.isRead ? 'Read' : 'Unread'}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        {!message.isRead && (
                          <button
                            onClick={() => handleMarkAsRead(message.id)}
                            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-primary hover:bg-opacity-80"
                            disabled={markAsReadMutation.isPending}
                          >
                            <FaCheck className="mr-2" /> Mark as Read
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-400">
              No messages found. When users submit the contact form, their messages will appear here.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;

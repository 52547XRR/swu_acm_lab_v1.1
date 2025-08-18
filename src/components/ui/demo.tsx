import { Component } from "@/components/ui/masonry";

const data = [
  { id: 1, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop', height: 400, name: 'Demo User 1', role: 'Developer', description: 'Full-stack developer' },
  { id: 2, image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=300&fit=crop', height: 300, name: 'Demo User 2', role: 'Designer', description: 'UI/UX designer' },
  { id: 3, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=300&fit=crop', height: 300, name: 'Demo User 3', role: 'Manager', description: 'Project manager' },
  { id: 4, image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=300&fit=crop', height: 300, name: 'Demo User 4', role: 'Analyst', description: 'Data analyst' },
  { id: 5, image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=300&fit=crop', height: 300, name: 'Demo User 5', role: 'Engineer', description: 'Software engineer' },
  { id: 6, image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=300&fit=crop', height: 300, name: 'Demo User 6', role: 'Architect', description: 'System architect' },
  { id: 7, image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=200&fit=crop', height: 200, name: 'Demo User 7', role: 'Tester', description: 'QA engineer' },
  { id: 8, image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=300&fit=crop', height: 300, name: 'Demo User 8', role: 'DevOps', description: 'DevOps engineer' },
  { id: 9, image: 'https://images.unsplash.com/photo-1546961329-78bef0414d7c?w=400&h=200&fit=crop', height: 200, name: 'Demo User 9', role: 'Support', description: 'Technical support' },
  { id: 10, image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&h=400&fit=crop', height: 400, name: 'Demo User 10', role: 'Lead', description: 'Team lead' },
  { id: 11, image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=250&fit=crop', height: 250, name: 'Demo User 11', role: 'Intern', description: 'Junior developer' },
  { id: 12, image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=350&fit=crop', height: 350, name: 'Demo User 12', role: 'Senior', description: 'Senior developer' },
  { id: 13, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=420&fit=crop', height: 420, name: 'Demo User 13', role: 'Expert', description: 'Domain expert' },
  { id: 14, image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=280&fit=crop', height: 280, name: 'Demo User 14', role: 'Consultant', description: 'Technical consultant' },
  { id: 15, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=310&fit=crop', height: 310, name: 'Demo User 15', role: 'Researcher', description: 'Research scientist' },
];

const DemoOne = () => {
  return (
    <div className="flex w-full h-screen justify-center items-center p-4 bg-gray-50 dark:bg-gray-950">
      <div className="w-full max-w-screen-xl mx-auto h-[80vh] overflow-auto border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg bg-white dark:bg-gray-900 p-4">
        <Component data={data} />
      </div>
    </div>
  );
};

export { DemoOne }; 
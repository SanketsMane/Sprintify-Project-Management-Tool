import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, Mail, Phone, ExternalLink, Heart, Code, Coffee } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "@/components/logo";

const About = () => {
  const skills = [
    "React", "TypeScript", "Node.js", "Express", "MongoDB", 
    "Next.js", "Tailwind CSS", "Python", "Java", "AWS"
  ];

  const projects = [
    {
      name: "Sprintify",
      description: "Advanced MERN B2B Teams Project Management SaaS",
      tech: ["React", "TypeScript", "Node.js", "MongoDB", "Express"],
      status: "Active"
    },
    {
      name: "E-Commerce Platform", 
      description: "Full-stack e-commerce solution with payment integration",
      tech: ["Next.js", "Stripe", "PostgreSQL", "Prisma"],
      status: "Completed"
    },
    {
      name: "Task Management System",
      description: "Real-time collaborative task management application",
      tech: ["React", "Socket.io", "Node.js", "Redis"],
      status: "Completed"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/50">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Logo />
            <span className="text-2xl font-bold">Sprintify</span>
          </div>
          <h1 className="text-4xl font-bold mb-4">About the Developer</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Passionate full-stack developer creating innovative solutions for modern businesses
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {/* Developer Info Card */}
          <Card className="md:col-span-2 lg:col-span-1">
            <CardHeader className="text-center">
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">SM</span>
              </div>
              <CardTitle className="text-2xl">Sanket Mane</CardTitle>
              <p className="text-muted-foreground">Full-Stack Developer</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <a
                  href="mailto:contactsanket1@gmail.com"
                  className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  contactsanket1@gmail.com
                </a>
                <a
                  href="tel:+917310013030"
                  className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  +91 7310013030
                </a>
                <a
                  href="https://github.com/SanketsMane"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
                >
                  <Github className="h-4 w-4" />
                  GitHub Profile
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              
              <div className="pt-4 border-t">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                  <span>Passionate about technology</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Code className="h-4 w-4" />
                  <span>Clean code enthusiast</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Coffee className="h-4 w-4" />
                  <span>Fueled by coffee</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Skills Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5" />
                Technical Skills
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Experience Card */}
          <Card>
            <CardHeader>
              <CardTitle>Experience</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold">Full-Stack Developer</h4>
                <p className="text-sm text-muted-foreground">Freelance • 2022 - Present</p>
                <p className="text-sm mt-1">
                  Developing modern web applications using MERN stack, focusing on scalable and user-friendly solutions.
                </p>
              </div>
              <div>
                <h4 className="font-semibold">Software Engineer</h4>
                <p className="text-sm text-muted-foreground">Tech Startup • 2021 - 2022</p>
                <p className="text-sm mt-1">
                  Built enterprise applications and contributed to various open-source projects.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Projects Card */}
          <Card className="md:col-span-2 lg:col-span-3">
            <CardHeader>
              <CardTitle>Featured Projects</CardTitle>
              <p className="text-muted-foreground">
                A showcase of some of my recent work and contributions
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                  <div key={project.name} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold">{project.name}</h4>
                      <Badge variant={project.status === "Active" ? "default" : "secondary"}>
                        {project.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {project.tech.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Contact CTA Card */}
          <Card className="md:col-span-2 lg:col-span-3 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border-blue-200 dark:border-blue-800">
            <CardContent className="text-center py-8">
              <h3 className="text-2xl font-bold mb-4">Let's Work Together</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                I'm always excited to work on new projects and collaborate with passionate teams. 
                Whether you need a full-stack application, consulting, or just want to say hi, feel free to reach out!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild>
                  <a href="mailto:contactsanket1@gmail.com">
                    <Mail className="h-4 w-4 mr-2" />
                    Get in Touch
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="https://github.com/SanketsMane" target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4 mr-2" />
                    View GitHub
                    <ExternalLink className="h-3 w-3 ml-1" />
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Back to App */}
        <div className="text-center mt-12">
          <Button variant="outline" asChild>
            <Link to="/">
              ← Back to Sprintify
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default About;
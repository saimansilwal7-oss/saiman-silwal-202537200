import { Link, NavLink, Route, Routes, useParams } from "react-router-dom";

const courses = [
  { id: "web101", title: "HTML Foundations", category: "Web", level: "Beginner", credits: 3, description: "Build accessible pages with semantic HTML, forms, and document structure." },
  { id: "js202", title: "JavaScript Essentials", category: "Programming", level: "Beginner", credits: 3, description: "Practice variables, functions, arrays, DOM events, and asynchronous JavaScript." },
  { id: "react301", title: "React Interfaces", category: "Programming", level: "Intermediate", credits: 4, description: "Create reusable components and interactive interfaces with props and state." },
  { id: "api210", title: "Working with APIs", category: "Web", level: "Intermediate", credits: 3, description: "Fetch remote data, handle errors, and render dynamic information." }
];

function Layout() {
  return <><header className="top"><Link className="brand" to="/">Course Hub</Link><nav><NavLink to="/">Home</NavLink><NavLink to="/courses">Courses</NavLink><NavLink to="/about">About</NavLink></nav></header><main><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/courses" element={<Catalog />} />
    <Route path="/courses/:courseId" element={<CourseDetail />} />
    <Route path="/about" element={<About />} />
    <Route path="*" element={<NotFound />} />
  </Routes></main><footer>Week 13.2 · React Router · Saiman Silwal</footer></>;
}
function Home(){return <section className="hero"><p className="eyebrow">WEEK 13.2 · CLIENT-SIDE ROUTING</p><h1>Explore the Course Hub</h1><p>Navigate between pages without a full reload. Open the catalog, inspect a course detail route, and test the fallback page.</p><Link className="button" to="/courses">Browse courses</Link></section>}
function Catalog(){return <><h1>Course catalog</h1><p>Select a course to open its dynamic route.</p><div className="grid">{courses.map(course=><article className="card" key={course.id}><span>{course.category} · {course.level}</span><h2>{course.title}</h2><p>{course.description}</p><p>{course.credits} credits</p><Link to={"/courses/"+course.id}>View course →</Link></article>)}</div></>}
function CourseDetail(){const{courseId}=useParams();const course=courses.find(item=>item.id===courseId);if(!course)return <NotFound message="That course does not exist."/>;return <article className="card detail"><p className="eyebrow">COURSE DETAILS</p><h1>{course.title}</h1><p>{course.description}</p><p><strong>Category:</strong> {course.category}</p><p><strong>Level:</strong> {course.level}</p><p><strong>Credits:</strong> {course.credits}</p><Link to="/courses">← Back to catalog</Link></article>}
function About(){return <section className="card"><h1>About this project</h1><p>This coursework demonstrates React Router routes, navigation links, dynamic URL parameters, reusable page components, and a not-found route.</p></section>}
function NotFound({message="The page you requested could not be found."}){return <section className="card"><h1>404 · Page not found</h1><p>{message}</p><Link to="/">Return home</Link></section>}
export default function App(){return <Layout/>}
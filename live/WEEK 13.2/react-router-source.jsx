import { BrowserRouter, Routes, Route, Link, useParams } from "react-router-dom";
const courses = [{ id: "web101", title: "HTML Foundations" }, { id: "js202", title: "JavaScript Essentials" }, { id: "react301", title: "React Interfaces" }];
function Home(){ return <h1>Course Hub</h1>; }
function Catalog(){ return <>{courses.map(course => <p key={course.id}><Link to={`/courses/${course.id}`}>{course.title}</Link></p>)}</>; }
function Detail(){ const { id } = useParams(); const course = courses.find(item => item.id === id); return course ? <h1>{course.title}</h1> : <h1>Course not found</h1>; }
function NotFound(){ return <Link to="/">Return home</Link>; }
export default function App(){ return <BrowserRouter><nav><Link to="/">Home</Link> · <Link to="/courses">Courses</Link></nav><Routes><Route path="/" element={<Home/>}/><Route path="/courses" element={<Catalog/>}/><Route path="/courses/:id" element={<Detail/>}/><Route path="*" element={<NotFound/>}/></Routes></BrowserRouter>; }

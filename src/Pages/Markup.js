import { BrowserRouter,Routes,Route } from "react-router-dom"
import Layout from "../Component/Layout"
import About from "./About"
import Home from "./Home"
import Blog from "./Blog"
import Pages from "./Pages"
import Support from "./Support"

  
function Markup() {
  return (
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="blog" element={<Blog />} />
          <Route path="pages" element={<Pages />} />
          <Route path="Support" element={<Support />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default Markup;
import { Carousel } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./gallery.css";
const Gallery = () => {
  const navigate = useNavigate();
  useEffect(() => {
    if(!localStorage.getItem("name")){
      navigate("/login")
    }
  },[]);
  return (
    <>
    <div className="galler_container">
    <Carousel cols={3} rows={2} loop autoplay={3000} >
      <Carousel.Item>
        <img src="https://rosehillflowers.imgix.net/images/itemVariation/2510141628DreamaPastelDream-25012742935.png?w=465&h=558&fit=crop&dpr=2" height="400px" width="300px" alt="/" />
      </Carousel.Item>
      <Carousel.Item>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6ueEQ-9dUD7-lhKQXsufrQo8-7Uy6vhQ0Ug&s" height="400px" width="300px" alt="/" />
      </Carousel.Item>
      <Carousel.Item>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJtqizLWNU4kNDJ_juFM34fD_VFezbdtr-6g&s" height="400px" width="300px" alt="/" />
      </Carousel.Item>
      <Carousel.Item>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxAvMfRUB9sWFrnkpLGe3JkbNbYqnVGDi8VA&s" height="400px" width="300px" alt="/" />
      </Carousel.Item>
           <Carousel.Item>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdYA1v2bPFXPYmSiAUxf5CO7kZh6odr-__JQ&s" height="400px" width="300px" alt="/" />
      </Carousel.Item>
        <Carousel.Item>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmM5XUibx3LkGKnD4-9lVY0eRYQgBL7euojw&s"height="400px" width="300px" alt="/" />
      </Carousel.Item>
       <Carousel.Item>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfXlJ8Kw-pdBAaX82QGf96UlJRpXnkSKcCQA&s"height="400px" width="300px" alt="/" />
      </Carousel.Item>
       <Carousel.Item>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcJgy9HYBVm1OCEIsiFGEQeefRAfk6R2SnMg&s"height="400px" width="300px" alt="/" />
      </Carousel.Item>
       <Carousel.Item>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXv8NR89H24gYpom_MXXltYEagiaTSt-sENA&s"height="400px" width="300px" alt="/" />
      </Carousel.Item>
       <Carousel.Item>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGNQin90q3uOE_kVcLIZJYFPgaU818pOipFg&s"height="400px" width="300px" alt="/" />
      </Carousel.Item>
       <Carousel.Item>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT56CqTzh7qssPyVpmFC7lj3PG-qC9DX5gUvA&s"height="400px" width="300px" alt="/" />
      </Carousel.Item>
         <Carousel.Item>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC1Wd1egddrgKxkmCwvO3x-Ts7I1o-0yy5EA&s"height="400px" width="300px" alt="/" />
      </Carousel.Item>
    </Carousel>
    </div>
    </>
  )
}

export default Gallery;



import style from "../Atoms/atoms.module.css"
function Button({img, text, className, classNameImg}) {
    return ( 
        <>
            <button className={className} id={style.button}>
                <img src={img} alt="" className={classNameImg}/>
                {text}
            </button>
        </>
    );
}

export default Button;
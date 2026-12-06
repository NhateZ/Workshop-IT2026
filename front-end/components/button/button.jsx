import './button.css'

export default function Button(props) {
    const {text, clickHandler, styleType} = props;

    return (
        <button className={styleType} onClick={clickHandler}>{text}</button>
    )
}
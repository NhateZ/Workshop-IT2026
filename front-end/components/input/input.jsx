import './input.css'

export default function InputBox(props) {
    const {text, image, setter} = props;

    const handleChange = (e) => {
        setter(e.target.value);
    }

    return (
        <div className="input-wrapper">
            <img src={image} alt="image didn't load"/>
            <input type="text" placeholder={text} onChange={handleChange}></input>
        </div>
    )

}
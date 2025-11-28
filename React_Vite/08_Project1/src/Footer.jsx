

export default function Footer(){
    const today=new Date();
    return (
        <footer>
            <p>copyright &copy; {today.getFullYear()} </p>
        </footer>    
    )
}
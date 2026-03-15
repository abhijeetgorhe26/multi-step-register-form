export function register() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    if (!name || !email) {
        alert('please fill the field');
        return null;
    }

    console.log(name, email);
    return { name, email };
}



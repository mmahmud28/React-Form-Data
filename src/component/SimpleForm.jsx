import React from 'react';

const SimpleForm = () => {

    const fromSumbit=(e)=>{
        e.preventDefault();
        console.log("Form Sumbit");
        
    }
    return (
        <div className=''>
            <form onSubmit={fromSumbit}>
                <input type="text" />
                <br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default SimpleForm;
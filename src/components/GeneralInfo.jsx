const GeneralInfo = ({ info, setInfo }) => {
    const handleChange = (e) => {
        setInfo({ ...info, [e.target.name]: e.target.value });
    };

    return (
        <div className="general-info">
            <input type="text" name="name" placeholder="Name" value={info.name} onChange={handleChange} />
            <input type="email" name="email" placeholder="Email" value={info.email} onChange={handleChange} />
            <input type="tel" name="phone" placeholder="Phone" value={info.phone} onChange={handleChange} />
        </div>
    );
};

export default GeneralInfo;

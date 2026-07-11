const StudentCard = ({ user }) => {
  const { image, name, city, phone, gender } = user;
  return (
    <div>
      <img src={image} />
      <p>{name}</p>
      <p>{city}</p>
      <p>{gender}</p>
      <p>{phone}</p>
    </div>
  );
};

export default StudentCard;

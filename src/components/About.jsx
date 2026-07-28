function About() {
  const name = "ლიკა";
  const age = "15";
  const hobby = "ცურვა";
  const favouriteColor = "შავი";
  const isStudent = "true";

  return (
    <>
      <p>სახელი:{name}</p>
      <p>ასაკი:{age}</p>
      <p>ჰობი:{hobby}</p>
      <p>საყვარელი ფერი: {favouriteColor}</p>
      <p>სტუდენტი ხარ?:{isStudent}</p>
    </>
  );
}
export default About;
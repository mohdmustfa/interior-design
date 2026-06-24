function Map() {
  return (
    <div className="map-container">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d541327.0174071753!2d73.0536472!3d18.8058403!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c927e737a331%3A0xdc6ee2afe5efcf60!2sSonal%20Bhatia%20Interior%20Design%20%3A%20SBID!5e1!3m2!1sen!2sin!4v1782308865436!5m2!1sen!2sin"
        width="600"
        height="380"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        title="Sonal Bhatia Interior Design Location"
      />
    </div>
  );
}

export default Map;
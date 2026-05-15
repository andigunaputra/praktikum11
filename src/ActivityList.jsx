function ActivityList({ activities, deleteActivity }) {
  return (
    <ul>
      {activities.map((activity, index) => (
        <li key={index}>
          {activity}

          <button
            onClick={() => deleteActivity(index)}
            style={{ marginLeft: "10px" }}
          >
            Hapus
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ActivityList;
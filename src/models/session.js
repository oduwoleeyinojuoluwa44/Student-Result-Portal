module.exports = (sequelize, DataTypes) => {
  const Session = sequelize.define(
    'Session',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      session: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      semester: {
        type: DataTypes.ENUM('first', 'second'),
        allowNull: false,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
      tableName: 'sessions',
      timestamps: false,
    }
  );

  Session.associate = (models) => {
    Session.hasMany(models.Result, { foreignKey: 'session_id' });
  };

  return Session;
};
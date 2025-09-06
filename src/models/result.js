module.exports = (sequelize, DataTypes) => {
  const Result = sequelize.define(
    'Result',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      student_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'student_profiles',
          key: 'id',
        },
      },
      course_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'courses',
          key: 'id',
        },
      },
      session_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'sessions',
          key: 'id',
        },
      },
      score: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      grade: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      grade_point: {
        type: DataTypes.DECIMAL(3, 2),
        allowNull: false,
      },
      remarks: {
        type: DataTypes.TEXT,
      },
      is_approved: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      added_by: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
      },
      approved_by: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id',
        },
      },
      created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      updated_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: 'results',
      timestamps: false,
    }
  );

  Result.associate = (models) => {
    Result.belongsTo(models.StudentProfile, { foreignKey: 'student_id' });
    Result.belongsTo(models.Course, { foreignKey: 'course_id' });
    Result.belongsTo(models.Session, { foreignKey: 'session_id' });
    Result.belongsTo(models.User, { foreignKey: 'added_by', as: 'addedBy' });
    Result.belongsTo(models.User, { foreignKey: 'approved_by', as: 'approvedBy' });
  };

  return Result;
};
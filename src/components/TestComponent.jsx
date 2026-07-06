const TestComponent = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-2xl text-center">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">🚗 Car Rental System</h1>
        <p className="text-gray-600 mb-6">Application is working correctly!</p>
        <div className="space-y-2">
          <p className="text-sm text-gray-500">✅ React is loaded</p>
          <p className="text-sm text-gray-500">✅ Tailwind CSS is working</p>
          <p className="text-sm text-gray-500">✅ Components are rendering</p>
        </div>
      </div>
    </div>
  );
};

export default TestComponent;

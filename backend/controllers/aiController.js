exports.checkSymptoms = (req, res) => {

    const { symptoms } = req.body;

    let diagnosis = "No major illness detected";
    let doctorType = "General Physician";
    let severity = "Low";

    // Convert symptoms to lowercase
    const symptomList = symptoms.map(s => s.toLowerCase());

    // Rule 1
    if (
        symptomList.includes("fever") &&
        symptomList.includes("cough")
    ) {
        diagnosis = "Possible Flu or Viral Infection";
        doctorType = "General Physician";
        severity = "Medium";
    }

    // Rule 2
    else if (
        symptomList.includes("chest pain")
    ) {
        diagnosis = "Possible Heart-related Issue";
        doctorType = "Cardiologist";
        severity = "High";
    }

    // Rule 3
    else if (
        symptomList.includes("headache") &&
        symptomList.includes("vomiting")
    ) {
        diagnosis = "Possible Migraine or Neurological Issue";
        doctorType = "Neurologist";
        severity = "Medium";
    }

    res.status(200).json({
        diagnosis,
        recommendedDoctor: doctorType,
        severity
    });
};
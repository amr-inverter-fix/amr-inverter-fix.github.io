/* Inverter Fix - data23: Alpha ESS SMILE-T10 hybrid (official Alpha ESS "SMILE-T10 Installation Manual" V05.1, section 10.2.1 Inverter Error Troubleshooting, alphaess.it; checked 2026-11-30). Names and steps are the manual wording, including its spelling. Battery protection and battery error LED tables (10.2.2, 10.2.3) are not included. */
Object.assign(window.KB.src,{
alphaess:{name:"Alpha ESS SMILE-T10 hybrid",doc:"Alpha ESS SMILE-T10 Installation Manual, 10.2.1 Inverter Error Troubleshooting: error number, description and solution",url:"https://www.alphaess.it/Public/Uploads/uploadfile/files/20230904/InstallationManualENSMILET10HVV05.1408023.pdf"}
});
window.KB.faults.push(
{"b": "alphaess", "c": "100000", "n": "Grid_OVP", "k": "grid", "a": ["100000", "Grid_OVP"], "s": ["1. Check whether Grid is abnormal.", "2. Confirm whether the grid cable connection is normal.", "3. Restart inverter and ensure whether the fault is existing."]},
{"b": "alphaess", "c": "100001", "n": "Grid_UVP", "k": "grid", "a": ["100001", "Grid_UVP"], "s": ["1. Check whether Grid is abnormal.", "2. Confirm whether the grid cable connection is normal.", "3. Restart inverter and ensure whether the fault is existing."]},
{"b": "alphaess", "c": "100002", "n": "Grid_OFP", "k": "grid", "a": ["100002", "Grid_OFP"], "s": ["1. Check whether Grid is abnormal.", "2. Confirm whether the grid cable connection is normal.", "3. Restart inverter and ensure whether the fault is existing."]},
{"b": "alphaess", "c": "100003", "n": "Grid_UFP", "k": "grid", "a": ["100003", "Grid_UFP"], "s": ["1. Check whether Grid is abnormal.", "2. Confirm whether the grid cable connection is normal.", "3. Restart inverter and ensure whether the fault is existing."]},
{"b": "alphaess", "c": "100005", "n": "BUS_OVP1", "k": "internal", "a": ["100005", "BUS_OVP1"], "s": ["Restart inverter and ensure whether the fault is existing."]},
{"b": "alphaess", "c": "100006", "n": "BUS_OVP2", "k": "internal", "a": ["100006", "BUS_OVP2"], "s": ["Restart inverter and ensure whether the fault is existing."]},
{"b": "alphaess", "c": "100008", "n": "GFCI_fault", "k": "insulation", "a": ["100008", "GFCI_fault"], "s": ["Restart inverter and ensure whether the fault is existing."]},
{"b": "alphaess", "c": "100009", "n": "Leakage current test failure", "k": "insulation", "a": ["100009", "Leakage current test failure"], "s": ["Restart inverter and ensure whether the fault is existing."]},
{"b": "alphaess", "c": "100010", "n": "Grid relay fault", "k": "internal", "a": ["100010", "Grid relay fault"], "s": ["Restart inverter and ensure whether the fault is existing."]},
{"b": "alphaess", "c": "100011", "n": "Over_Temperature", "k": "temp", "a": ["100011", "Over_Temperature"], "s": ["1. Check whether the environment around inverter is with poor heat dissipation.", "2. Confirm whether inverter installation meet the installation requirements."]},
{"b": "alphaess", "c": "100014", "n": "M_S_com_fault", "k": "comm", "a": ["100014", "M_S_com_fault"], "s": ["Restart System and ensure whether the fault is existing."]},
{"b": "alphaess", "c": "100038", "n": "Output DC over current", "k": "load", "a": ["100038", "Output DC over current"], "s": ["Restart System and ensure whether the fault is existing."]},
{"b": "alphaess", "c": "100043", "n": "Output_overload", "k": "load", "a": ["100043", "Output_overload"], "s": ["1. Check whether Backup load is overload.", "2. Restart inverter and confirm whether the fault is existing."]},
{"b": "alphaess", "c": "100044", "n": "APU UVP", "k": "internal", "a": ["100044", "APU UVP"], "s": ["Restart System and ensure whether the fault is existing."]},
{"b": "alphaess", "c": "100046", "n": "DC_Input_Disturbance", "k": "pvdc", "a": ["100046", "DC_Input_Disturbance"], "s": ["Restart System and ensure whether the fault is existing."]},
{"b": "alphaess", "c": "100047", "n": "Grid disturbance", "k": "grid", "a": ["100047", "Grid disturbance"], "s": ["1. Check whether Grid is abnormal.", "2. Confirm connection of gird cable is normal.", "3. Restart inverter and ensure whether the fault is existing."]},
{"b": "alphaess", "c": "100048", "n": "Grid_unbalance", "k": "grid", "a": ["100048", "Grid_unbalance"], "s": ["1. Check whether Grid is abnormal.", "2. Confirm connection of gird cable is normal.", "3. Restart inverter and ensure whether the fault is existing."]},
{"b": "alphaess", "c": "100049", "n": "Frequency jitter", "k": "grid", "a": ["100049", "Frequency jitter"], "s": ["1. Check whether Grid is abnormal.", "2. Confirm connection of gird cable is normal.", "3. Restart inverter and ensure whether the fault is existing."]},
{"b": "alphaess", "c": "100050", "n": "Grid_overcurrent", "k": "grid", "a": ["100050", "Grid_overcurrent"], "s": ["The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer."]},
{"b": "alphaess", "c": "100051", "n": "Grid_current_track_fault", "k": "grid", "a": ["100051", "Grid_current_track_fault"], "s": ["Restart inverter and ensure whether the fault is existing."]},
{"b": "alphaess", "c": "100052", "n": "Backup_ovp", "k": "load", "a": ["100052", "Backup_ovp"], "s": ["1. Check whether Backup port cable is normal.", "2. Restart inverter and confirm whether the fault is existing."]},
{"b": "alphaess", "c": "100053", "n": "Dc_bus_unbalancevolt", "k": "internal", "a": ["100053", "Dc_bus_unbalancevolt"], "s": ["Restart inverter and ensure whether the fault is existing."]},
{"b": "alphaess", "c": "100054", "n": "Dc_bus_undervolt", "k": "internal", "a": ["100054", "Dc_bus_undervolt"], "s": ["Restart inverter and ensure whether the fault is existing."]},
{"b": "alphaess", "c": "100055", "n": "Dc_bus_unbalancevolt2", "k": "internal", "a": ["100055", "Dc_bus_unbalancevolt2"], "s": ["Restart inverter and ensure whether the fault is existing."]},
{"b": "alphaess", "c": "100056", "n": "IGBT_over_current", "k": "internal", "a": ["100056", "IGBT_over_current"], "s": ["Restart inverter and ensure whether the fault is existing."]},
{"b": "alphaess", "c": "100057", "n": "Grid_disturbance2", "k": "grid", "a": ["100057", "Grid_disturbance2"], "s": ["1. Confirm whether Grid is distorted severely.", "2. Check whether PV cable connection is reliable."]},
{"b": "alphaess", "c": "100058", "n": "AFCI_check_protect", "k": "arc", "a": ["100058", "AFCI_check_protect"], "s": ["1. Check whether PV cable connection is reliable.", "2. Check whether PV cable is damaged."]},
{"b": "alphaess", "c": "100059", "n": "Grid_current_sampling_abnormal", "k": "grid", "a": ["100059", "Grid_current_sampling_abnormal"], "s": ["1. Confirm whether Grid is distorted severely.", "2. Check whether PV cable connection is reliable."]},
{"b": "alphaess", "c": "100060", "n": "Dsp_selfcheck", "k": "internal", "a": ["100060", "Dsp_selfcheck"], "s": ["Restart inverter and ensure whether the fault is existing."]},
{"b": "alphaess", "c": "100061", "n": "Grid_short_time_over_current", "k": "grid", "a": ["100061", "Grid_short_time_over_current"], "s": ["1. Confirm whether Grid is distorted severely.", "2. Check whether PV cable connection is reliable."]},
{"b": "alphaess", "c": "100062", "n": "Bat_overvolt_hardware_fault", "k": "battery", "a": ["100062", "Bat_overvolt_hardware_fault"], "s": ["1. Check whether battery breaker has tripped off.", "2. Check whether battery is damaged."]}
);
